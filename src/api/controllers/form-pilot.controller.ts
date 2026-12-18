import { injectable, container } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { FormPilotService } from '../../services/form-pilot.service';

@injectable()
export class FormPilotController {
    public router: Router;
    private formPilotService: FormPilotService;

    constructor() {
        this.router = Router();
        this.formPilotService = container.resolve(FormPilotService);
        this.routes();
    }

    public fillForm = async (req: Request, res: Response): Promise<void> => {
        try {
            const { fields, user_data, session_id, entryNum } = req.body;

            if (!fields || !Array.isArray(fields) || !user_data) {
                res.status(400).json({ message: 'fields array and user_data object are required' });
                return;
            }

            const mapping = await this.formPilotService.mapFormFields(fields, user_data, entryNum);

            // Automatically infer field actions if not provided
            const finalMapping = mapping.map((m: any) => {
                if (!m.action) {
                    const originalField = fields.find(f => (f.id || f.name) === m.id);
                    if (originalField) {
                        if (originalField.type === 'select') m.action = 'select';
                        else if (originalField.type === 'checkbox') m.action = 'check';
                        else if (originalField.type === 'radio') m.action = 'radio';
                        else m.action = 'type';
                    } else {
                        m.action = 'type';
                    }
                }
                return m;
            });

            res.json({
                session_id: session_id || Date.now().toString(),
                mapping: finalMapping,
                fields_received: fields.length,
                fields_mapped: finalMapping.length
            });
        } catch (error: any) {
            console.error('Form pilot fill error:', error);
            const status = error.statusCode || 500;
            res.status(status).json({ message: error.message || 'processing failed' });
        }
    };

    private routes() {
        // Assume authenticateUser middleware will be applied at the router level if needed,
        // or we can add it here if imported.
        this.router.post('/fill', this.fillForm);
    }
}

export default FormPilotController;
