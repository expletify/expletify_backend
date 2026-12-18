import { createMap, createMapper, forMember, mapFrom, mapWith } from '@automapper/core';
import { classes } from '@automapper/classes';
import User from '@data/models/user.model';
import {
  RequestDemoResponseDTO,
  UserResponseDTO,
  UserSubscriptionResponseDTO,
  SubscriptionFeatureResponseDTO,
  UserSubscriptionPaymentResponseDTO,
  TicketResponseDTO,
  TicketLogResponseDTO,
  RoleResponseDTO,
  PermissionResponseDTO,
  FeatureManagerResponseDTO,
} from '@dtos/response';

import {
  RequestDemoDTO,
  UserRequestDTO,
  SubscriptionRequestDTO,
  UserSubscriptionRequestDTO,
  UserSubscriptionPaymentRequestDTO,
  SubscriptionFeatureRequestDTO,
  UserSubscriptionLimitRequestDTO,
  TicketRequestDTO,
  TicketLogRequestDTO,
  PermissionRequestDTO,
  RoleRequestDTO,
  FeatureManagerRequestDTO,
} from '@dtos/request';


import { RequestDemo } from '@data/models/request-demo.model';
import UserSubscription from '@data/models/subscription/user-subscription.model';
import UserSubscriptionLimit from '@data/models/subscription/user-subscription-limit.model';
import { UserSubscriptionLimitResponseDTO } from '@dtos/response/subscription/user-subscription-Limit-response.dto';
import Subscriptions from '@data/models/subscription/subscription.model';
import { SubscriptionResponseDTO } from '@dtos/response/subscription/subscription-response.dto';
import SubscriptionFeature from '@data/models/subscription/subscription-feature.model';
import UserSubscriptionPayment from '@data/models/subscription/user-subscription-payment.model';
import { Ticket } from '@data/models/ticket.model';
import { TicketLog } from '@data/models/ticket-log.model';
import { Role } from '@data/models/role.model';
import { Permission } from '@data/models/permission.model';
import { FeatureManager } from '@data/models/feature-manager.model';
import DefaultEmailAssignment from '@data/models/default-email-assignment.model';
import DefaultEmailAssignmentRequestDto from '@dtos/request/default-email-assignment-request.dto';
import DefaultEmailAssignmentResponseDto from '@dtos/response/default-email-assignment-response.dto';

const mapper = createMapper({
  strategyInitializer: classes(),
});

createMap(
  mapper,
  UserRequestDTO,
  User,
  forMember(
    (destination) => destination.gender,
    mapFrom((source) => source.gender),
  ),
  forMember(
    (destination) => destination.userRoleIds,
    mapFrom((source) => source.roleIds),
  ),
);
createMap(
  mapper,
  User,
  UserResponseDTO,
  forMember(
    (destination) => destination.gender,
    mapFrom((source) => source.gender),
  ),
  forMember(
    (destination) => destination.role,
    mapFrom((source) => {
      return Array.isArray(source.userRole)
        ? source.userRole.map((role) => mapper.map(role, Role, RoleResponseDTO))
        : null;
    }),
  ),
);
createMap(
  mapper,
  SubscriptionRequestDTO,
  Subscriptions,
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
  forMember(
    (destination) => destination.priceUsd,
    mapFrom((source) => source.priceUsd),
  ),
  forMember(
    (destination) => destination.description,
    mapFrom((source) => source.description),
  ),
  forMember(
    (destination) => destination.isActive,
    mapFrom((source) => source.isActive),
  ),
);

createMap(
  mapper,
  Subscriptions,
  SubscriptionResponseDTO,
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
  forMember(
    (destination) => destination.priceUsd,
    mapFrom((source) => source.priceUsd),
  ),
  forMember(
    (destination) => destination.description,
    mapFrom((source) => source.description),
  ),
  forMember(
    (destination) => destination.isActive,
    mapFrom((source) => source.isActive),
  ),
  forMember(
    (destination) => destination.subscriptionFeature,
    mapFrom(
      (source) =>
        source.subscriptionFeature &&
        mapper.mapArray(source.subscriptionFeature, SubscriptionFeature, SubscriptionFeatureResponseDTO),
    ),
  ),
);

createMap(
  mapper,
  UserSubscriptionRequestDTO,
  UserSubscription,
  forMember(
    (destination) => destination.subscriptionId,
    mapFrom((source) => source.subscriptionId),
  ),
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
);

createMap(
  mapper,
  UserSubscription,
  UserSubscriptionResponseDTO,
  forMember(
    (destination) => destination.subscriptionId,
    mapFrom((source) => source.subscriptionId),
  ),
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
  forMember(
    (destination) => destination.startDate,
    mapFrom((source) => source.startDate),
  ),
  forMember(
    (destination) => destination.endDate,
    mapFrom((source) => source.endDate),
  ),
  forMember(
    (destination) => destination.user,
    mapFrom((source) => source.user && mapper.map(source.user, User, UserResponseDTO)),
  ),
  forMember(
    (destination) => destination.subscription,
    mapFrom((source) => source.subscription && mapper.map(source.subscription, Subscriptions, SubscriptionResponseDTO)),
  ),
  forMember(
    (destination) => destination.userSubscriptionPayment,
    mapFrom(
      (source) =>
        source.userSubscriptionPayment &&
        mapper.map(source.userSubscriptionPayment, UserSubscriptionPayment, UserSubscriptionPaymentResponseDTO),
    ),
  ),
  forMember(
    (destination) => destination.userSubscriptionLimit,
    mapFrom(
      (source) =>
        source.userSubscriptionLimit &&
        mapper.map(source.userSubscriptionLimit, UserSubscriptionLimit, UserSubscriptionLimitResponseDTO),
    ),
  ),
);

createMap(
  mapper,
  UserSubscriptionPaymentRequestDTO,
  UserSubscriptionPayment,
  forMember(
    (destination) => destination.userSubscriptionId,
    mapFrom((source) => source.userSubscriptionId),
  ),
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
  forMember(
    (destination) => destination.amount,
    mapFrom((source) => source.amount),
  ),
  forMember(
    (destination) => destination.transactionId,
    mapFrom((source) => source.transactionId),
  ),
  forMember(
    (destination) => destination.paymentDate,
    mapFrom((source) => source.paymentDate),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
);

createMap(
  mapper,
  UserSubscriptionPayment,
  UserSubscriptionPaymentResponseDTO,
  forMember(
    (destination) => destination.userSubscriptionId,
    mapFrom((source) => source.userSubscriptionId),
  ),
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
  forMember(
    (destination) => destination.amount,
    mapFrom((source) => source.amount),
  ),
  forMember(
    (destination) => destination.transactionId,
    mapFrom((source) => source.transactionId),
  ),
  forMember(
    (destination) => destination.paymentDate,
    mapFrom((source) => source.paymentDate),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
);

createMap(
  mapper,
  SubscriptionFeatureRequestDTO,
  SubscriptionFeature,
  forMember(
    (destination) => destination.subscriptionId,
    mapFrom((source) => source.subscriptionId),
  ),
  forMember(
    (destination) => destination.featureKey,
    mapFrom((source) => source.featureKey),
  ),
  forMember(
    (destination) => destination.featureValue,
    mapFrom((source) => source.featureValue),
  ),
);

createMap(
  mapper,
  SubscriptionFeature,
  SubscriptionFeatureResponseDTO,
  forMember(
    (destination) => destination.subscriptionId,
    mapFrom((source) => source.subscriptionId),
  ),
  forMember(
    (destination) => destination.featureKey,
    mapFrom((source) => source.featureKey),
  ),
  forMember(
    (destination) => destination.featureValue,
    mapFrom((source) => source.featureValue),
  ),
);

createMap(
  mapper,
  UserSubscriptionLimitRequestDTO,
  UserSubscriptionLimit,
  forMember(
    (destination) => destination.userSubscriptionId,
    mapFrom((source) => source.userSubscriptionId),
  ),
  forMember(
    (destination) => destination.features,
    mapFrom((source) => source.features),
  ),
);

createMap(
  mapper,
  UserSubscriptionLimit,
  UserSubscriptionLimitResponseDTO,
  forMember(
    (destination) => destination.userSubscriptionId,
    mapFrom((source) => source.userSubscriptionId),
  ),
  forMember(
    (destination) => destination.features,
    mapFrom((source) => source.features),
  ),
);


createMap(mapper, RequestDemoDTO, RequestDemo);
createMap(mapper, RequestDemo, RequestDemoResponseDTO);

createMap(
  mapper,
  TicketRequestDTO,
  Ticket,
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
  forMember(
    (destination) => destination.assignedToId,
    mapFrom((source) => source.assignedToId),
  ),
  forMember(
    (destination) => destination.subject,
    mapFrom((source) => source.subject),
  ),
  forMember(
    (destination) => destination.description,
    mapFrom((source) => source.description),
  ),
  forMember(
    (destination) => destination.priority,
    mapFrom((source) => source.priority),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
  forMember(
    (destination) => destination.category,
    mapFrom((source) => source.category),
  ),
  forMember(
    (destination) => destination.comment,
    mapFrom((source) => source.comment),
  ),
);

createMap(
  mapper,
  Ticket,
  TicketResponseDTO,
  forMember(
    (destination) => destination.id,
    mapFrom((source) => source.id),
  ),
  forMember(
    (destination) => destination.userId,
    mapFrom((source) => source.userId),
  ),
  forMember(
    (destination) => destination.assignedToId,
    mapFrom((source) => source.assignedToId),
  ),
  forMember(
    (destination) => destination.subject,
    mapFrom((source) => source.subject),
  ),
  forMember(
    (destination) => destination.description,
    mapFrom((source) => source.description),
  ),
  forMember(
    (destination) => destination.priority,
    mapFrom((source) => source.priority),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
  forMember(
    (destination) => destination.category,
    mapFrom((source) => source.category),
  ),
  forMember(
    (destination) => destination.comment,
    mapFrom((source) => source.comment),
  ),
  forMember(
    (destination) => destination.closedAt,
    mapFrom((source) => source.closedAt),
  ),
  forMember(
    (destination) => destination.createdBy,
    mapFrom((source) => source.createdBy && mapper.map(source.createdBy, User, UserResponseDTO)),
  ),
  forMember(
    (destination) => destination.updatedBy,
    mapFrom((source) => source.updatedBy && mapper.map(source.updatedBy, User, UserResponseDTO)),
  ),
);
createMap(
  mapper,
  TicketLogRequestDTO,
  TicketLog,
  forMember(
    (destination) => destination.ticketId,
    mapFrom((source) => source.ticketId),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
  forMember(
    (destination) => destination.comment,
    mapFrom((source) => source.comment),
  ),
);

createMap(
  mapper,
  TicketLog,
  TicketLogResponseDTO,
  forMember(
    (destination) => destination.id,
    mapFrom((source) => source.id),
  ),
  forMember(
    (destination) => destination.ticketId,
    mapFrom((source) => source.ticketId),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
  forMember(
    (destination) => destination.comment,
    mapFrom((source) => source.comment),
  ),
  forMember(
    (destination) => destination.createdBy,
    mapFrom((source) => source.createdBy && mapper.map(source.createdBy, User, UserResponseDTO)),
  ),
  forMember(
    (destination) => destination.updatedBy,
    mapFrom((source) => source.updatedBy && mapper.map(source.updatedBy, User, UserResponseDTO)),
  ),
);
createMap(
  mapper,
  PermissionRequestDTO,
  Permission,
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
);

createMap(
  mapper,
  Permission,
  PermissionResponseDTO,
  forMember(
    (destination) => destination.id,
    mapFrom((source) => source.id),
  ),
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
);

createMap(
  mapper,
  RoleRequestDTO,
  Role,
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
  forMember(
    (destination) => destination.isDefault,
    mapFrom((source) => source.isDefault),
  ),
  forMember(
    (destination) => destination.permissionIds,
    mapFrom((source) => source.permissionIds),
  ),
);

createMap(
  mapper,
  Role,
  RoleResponseDTO,
  forMember(
    (destination) => destination.name,
    mapFrom((source) => source.name),
  ),
  forMember(
    (destination) => destination.isDefault,
    mapFrom((source) => source.isDefault),
  ),
  forMember(
    (destination) => destination.permission,
    mapFrom((source) => source.permission && mapper.mapArray(source.permission, Permission, PermissionResponseDTO)),
  ),
);

createMap(
  mapper,
  FeatureManagerRequestDTO,
  FeatureManager,
  forMember(
    (destination) => destination.featureKey,
    mapFrom((source) => source.featureKey),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
);

createMap(
  mapper,
  FeatureManager,
  FeatureManagerResponseDTO,
  forMember(
    (destination) => destination.featureKey,
    mapFrom((source) => source.featureKey),
  ),
  forMember(
    (destination) => destination.status,
    mapFrom((source) => source.status),
  ),
);
createMap(
  mapper,
  DefaultEmailAssignmentRequestDto,
  DefaultEmailAssignment,
  forMember(
    (destination) => destination.key,
    mapFrom((source) => source.key),
  ),
  forMember(
    (destination) => destination.value,
    mapFrom((source) => source.value),
  ),
  forMember(
    (destination) => destination.category,
    mapFrom((source) => source.category),
  ),
);
createMap(
  mapper,
  DefaultEmailAssignment,
  DefaultEmailAssignmentResponseDto,
  forMember(
    (destination) => destination.key,
    mapFrom((source) => source.key),
  ),
  forMember(
    (destination) => destination.value,
    mapFrom((source) => source.value),
  ),
  forMember(
    (destination) => destination.category,
    mapFrom((source) => source.category),
  ),
);

export { mapper };
