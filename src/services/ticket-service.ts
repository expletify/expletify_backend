/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { mapper } from '@config'; // Assuming you have your mapper configuration here
import { Ticket } from '../data/models/ticket.model';
import { TicketRequestDTO } from '../dtos/request/ticket-request.dto';
import { TicketResponseDTO } from '../dtos/response/ticket-response.dto';
import { DefaultEmailAssignmentService, EmailService, GenericService, UserService } from '@services';
import { delay, inject, injectable } from 'tsyringe';
import { nameof } from 'ts-simple-nameof';
import { TicketStatus } from '@utils/enum';
import { EMAIL } from '@utils/const';
import { UnknownError } from '@utils';
import { UserContext } from '@utils/context';

@injectable()
export class TicketService extends GenericService<Ticket, TicketRequestDTO, TicketResponseDTO> {
  private _userService: UserService;
  private _emailService: EmailService;
  private _defaultEmailAssignmentService: DefaultEmailAssignmentService;

  constructor(
    @inject(UserService) userService: UserService,
    @inject(EmailService) emailService: EmailService,
    @inject(delay(() => DefaultEmailAssignmentService)) _defaultEmailAssignmentService: DefaultEmailAssignmentService,
  ) {
    super(
      Ticket,
      (dto: TicketRequestDTO) => mapper.map(dto, TicketRequestDTO, Ticket),
      (entity: Ticket) => mapper.map(entity, Ticket, TicketResponseDTO),
      (entities: Ticket[]) => mapper.mapArray(entities, Ticket, TicketResponseDTO),
      (model: Partial<Ticket>) => ({
        where: {
          subject: model.subject,
          status: TicketStatus.Open,
        },
      }),
    );
    this._userService = userService;
    this._emailService = emailService;
    this._defaultEmailAssignmentService = _defaultEmailAssignmentService;
  }

  override async getById(id: string): Promise<TicketResponseDTO | Error> {
    return super.getById(id, [nameof<Ticket>((t) => t.createdBy), nameof<Ticket>((t) => t.updatedBy)]);
  }

  override async create(createDto: TicketRequestDTO): Promise<TicketResponseDTO | Error> {
    try {
      // Step 1: Fetch email from DefaultEmailAssignment table
      const emailAssignmentResult = await this._defaultEmailAssignmentService.findOne({
        where: { key: EMAIL.TICKET.SUPPORT_TICKET_ASSIGNMENT },
      });
      if (emailAssignmentResult instanceof Error) {
        return new UnknownError('Failed to retrieve email assignment');
      }
      const assigneeEmail = emailAssignmentResult.value;

      // Step 2: Fetch user ID using the email
      const userResult = await this._userService.findOne({ where: { email: assigneeEmail} });
      if (userResult instanceof Error) {
        return new UnknownError('Failed to retrieve user by email');
      }
      const assignedToId = userResult.id;
      const assigneeName = userResult.firstName;

      // Step 3: Add assignedToId to createDto
      createDto.assignedToId = assignedToId;

      // Step 4: Create the ticket
      const model: Ticket = this.dtoToEntityMapper(createDto).dataValues;

      const createResult = await this.repository.create(model);
      if (createResult.isFailure) {
        return createResult.error!;
      }
      const newTicket = createResult.value!;

      // Step 5: Prepare template data for email
      const templateData = {
        ...newTicket,
        firstName: assigneeName,
        ticketId: newTicket.id,
      };

      // Send notification email to the assignee
      await this._emailService.sendEmail<typeof templateData>({
        to: assigneeEmail,
        subject: EMAIL.SUBJECTS.TICKET_ASSIGNED_NOTIFICATION,
        templateName: EMAIL.TEMPLATES.TICKET_ASSIGNED_NOTIFICATION,
        templateData,
      });

      // Return the newly created ticket as a response DTO
      return mapper.map(newTicket, Ticket, TicketResponseDTO);
    } catch (error) {
      return new UnknownError('Failed to create ticket');
    }
  }

  override async update(id: string, updateDto: TicketRequestDTO): Promise<TicketResponseDTO | Error> {
    try {
      // Fetch the existing ticket
      const existingTicketResult = await this.repository.getById(id);
      if (existingTicketResult.isFailure) {
        return existingTicketResult.error!;
      }
      const existingTicket = existingTicketResult.value!;

      // Map DTO to model and update
      const model: Ticket = this.dtoToEntityMapper(updateDto).dataValues;
      model.id = id;

      const updateResult = await this.repository.update(id, model);
      if (updateResult.isFailure) {
        return updateResult.error!;
      }
      const updatedTicket = updateResult.value!;

      // Fetch current logged-in user
      const currentUserId = UserContext.userId; // Get the current user ID from the context

      // Condition 1: If the current user is updating their own ticket
      if (currentUserId === updateDto.userId) {
        // In this case, email the assignedToId
        const assigneeResult = await this._userService.getById(updatedTicket.assignedToId);
        if (assigneeResult instanceof Error) {
          console.error('Failed to retrieve assignee details:', assigneeResult);
        } else {
          const assignee = assigneeResult;
          const templateData = {
            ...updatedTicket,
            firstName: assignee.firstName,
            ticketId: updatedTicket.id,
          };

          // Send notification email to the new assignee
          await this._emailService.sendEmail<typeof templateData>({
            to: assignee.email,
            subject: EMAIL.SUBJECTS.TICKET_UPDATED_NOTIFICATION,
            templateName: EMAIL.TEMPLATES.TICKET_UPDATED_NOTIFICATION,
            templateData,
          });
        }
      }

      // Condition 2: If the current user is the assignee, send email to them (user context matches assignedToId)
      if (currentUserId === updatedTicket.assignedToId) {
        const userResult = await this._userService.getById(updateDto.userId); // Fetch the user by userId from the request body

        if (userResult instanceof Error) {
          console.error('Failed to retrieve user details for email:', userResult);
        } else {
          const user = userResult;
          const templateData = {
            ...updatedTicket,
            firstName: user.firstName,
            ticketId: updatedTicket.id,
          };

          await this._emailService.sendEmail<typeof templateData>({
            to: user.email,
            subject: EMAIL.SUBJECTS.TICKET_UPDATED_NOTIFICATION,
            templateName: EMAIL.TEMPLATES.TICKET_UPDATED_NOTIFICATION,
            templateData,
          });
        }
      }

      // Return updated ticket DTO
      return mapper.map(updatedTicket, Ticket, TicketResponseDTO);
    } catch (error) {
      return new UnknownError('Failed to update ticket');
    }
  }
}
