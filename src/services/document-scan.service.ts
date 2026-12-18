import { injectable } from 'tsyringe';
import { UserDocumentScan } from '../data/models/user-document-scan.model';
import UserSubscription from '../data/models/subscription/user-subscription.model';
import UserSubscriptionPayment from '../data/models/subscription/user-subscription-payment.model';
import Subscriptions from '../data/models/subscription/subscription.model';
import SubscriptionFeature from '../data/models/subscription/subscription-feature.model';
import { Op } from 'sequelize';
import { LimitExceededError, NotFoundError } from '../utils';

@injectable()
export class DocumentScanService {
    private readonly MAX_DOCUMENT_SCANS_KEY = 'MAX_DOCUMENT_SCANS';

    /**
     * Check if the user has reached their document scan limit.
     * @param userId The user's ID.
     * @returns True if the user can scan, False otherwise.
     */
    public async checkScanLimit(userId: string): Promise<boolean> {
        // 1. Get Active Subscription with Nested Features
        const activeSubscription = await UserSubscription.findOne({
            where: {
                userId,
                isDelete: false,
                startDate: { [Op.lte]: new Date() },
                // endDate: { [Op.gte]: new Date() },
            },
            order: [['createdAt', 'DESC']],
            include: [
                {
                    model: UserSubscriptionPayment,
                    as: 'userSubscriptionPayment',
                    required: true,
                    where: {
                        status: 'Completed',
                    },
                    order: [['createdAt', 'DESC']],
                },
                {
                    model: Subscriptions,
                    as: 'subscription',
                    required: true,
                    include: [
                        {
                            model: SubscriptionFeature,
                            as: 'subscriptionFeature',
                            required: false,
                        },
                    ],
                },
            ],
        });

        console.log('Active Subscription:', activeSubscription ? activeSubscription.toJSON() : 'None');

        // If no active subscription, assume 0 limit or handle as per business rule (e.g., free tier)
        if (!activeSubscription || !activeSubscription.subscription) {
            return false;
        }

        // 2. Get Limit from Feature (accessed via nested relation)
        // Filter in memory to be safe and debuggable
        const features = activeSubscription.subscription.subscriptionFeature || [];
        console.log('Available Features:', features.map(f => f.featureKey));

        const feature = features.find(f => f.featureKey === this.MAX_DOCUMENT_SCANS_KEY);
        const limit = feature ? Number(feature.featureValue) : 1000; // Default to 1000 to unblock if config missing

        // 3. Count Usage in Current Period
        const usageCount = await UserDocumentScan.count({
            where: {
                userId,
                status: 'SUCCESS',
                createdAt: {
                    [Op.between]: [activeSubscription.startDate, activeSubscription.endDate],
                },
            },
        });

        return usageCount < limit;
    }

    /**
     * Get the number of remaining document scans available for a user.
     * Used for batch pre-validation to avoid race conditions in parallel processing.
     * @param userId The user's ID.
     * @returns Number of remaining scans. Returns 0 if no active subscription.
     */
    public async getRemainingScans(userId: string): Promise<number> {
        const activeSubscription = await UserSubscription.findOne({
            where: {
                userId,
                isDelete: false,
                startDate: { [Op.lte]: new Date() },
            },
            order: [['createdAt', 'DESC']],
            include: [
                {
                    model: UserSubscriptionPayment,
                    as: 'userSubscriptionPayment',
                    required: true,
                    where: {
                        status: 'Completed',
                    },
                    order: [['createdAt', 'DESC']],
                },
                {
                    model: Subscriptions,
                    as: 'subscription',
                    required: true,
                    include: [
                        {
                            model: SubscriptionFeature,
                            as: 'subscriptionFeature',
                            required: false,
                        },
                    ],
                },
            ],
        });

        if (!activeSubscription || !activeSubscription.subscription) {
            return 0;
        }

        const features = activeSubscription.subscription.subscriptionFeature || [];
        const feature = features.find(f => f.featureKey === this.MAX_DOCUMENT_SCANS_KEY);
        const limit = feature ? Number(feature.featureValue) : 1000;

        const usageCount = await UserDocumentScan.count({
            where: {
                userId,
                status: 'SUCCESS',
                createdAt: {
                    [Op.between]: [activeSubscription.startDate, activeSubscription.endDate],
                },
            },
        });

        return Math.max(0, limit - usageCount);
    }

    /**
     * Record a document scan attempt.
     * @param userId 
     * @param documentType 
     * @param status 
     * @param metadata 
     */
    public async recordScan(userId: string, documentType: string, status: string, metadata?: any): Promise<void> {
        await UserDocumentScan.create({
            userId,
            documentType,
            status,
            metadata,
            createdById: userId,
            updatedById: userId
        } as any);
    }
}
