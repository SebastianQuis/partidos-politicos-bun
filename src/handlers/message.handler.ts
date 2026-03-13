import { messageSchema, type MessageParsed } from "../schemas/websocket-message.schema";
import { partyService } from "../services/party-service";
import type { WebSocketMessage, WebSocketResponse } from "../types";

// HANDLE ESPECIFICOS
export const createErrorResponse = (error: string): WebSocketResponse => {
    return {
        type: 'ERROR',
        payload: { error: error }
    }

}

const handleAddParty = (payload: MessageParsed['payload']): WebSocketResponse => {

    if (!payload?.name || !payload?.color || !payload?.borderColor) {
        return createErrorResponse('Name, color and borderColor are required to add a party');
    }

    const newParty = partyService.add(payload.name, payload.color, payload.borderColor);

    return {
        type: 'PARTY_ADDED',
        payload: newParty,
    }
}

const handleUpdateParty = (payload: MessageParsed['payload']): WebSocketResponse => {

    if (!payload?.id) {
        return createErrorResponse('ID is required to update a party');
    }

    const updatedParty = partyService.update(payload?.id, payload);

    if (!updatedParty) {
        return createErrorResponse(`Party with id ${payload?.id} not found`);
    }

    return {
        type: 'PARTY_UPDATED',
        payload: updatedParty,
    }
}

const handleDeleteParty = (payload: MessageParsed['payload']): WebSocketResponse => {

    if (!payload?.id) {
        return createErrorResponse('ID is required to delete a party');
    }

    const deletedParty = partyService.delete(payload?.id);

    if (!deletedParty) {
        return createErrorResponse(`Party with id ${payload?.id} not found`);
    }

    return {
        type: 'PARTY_DELETED',
        payload: deletedParty
    }
}

export const handleGetParties = (): WebSocketResponse => {
    return {
        type: 'PARTIES_LIST',
        payload: partyService.getAll(),
    }
}

const handleIncrementVote = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('ID is required to increment votes');
    }

    const updateParty = partyService.incrementVotes(payload?.id);

    if (!updateParty) {
        return createErrorResponse(`Party with id ${payload?.id} not found`);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updateParty,
    }
}


const handleDecrementVote = (payload: MessageParsed['payload']): WebSocketResponse => {
    if (!payload?.id) {
        return createErrorResponse('ID is required to decrement votes');
    }

    const updateParty = partyService.decrementVotes(payload?.id);

    if (!updateParty) {
        return createErrorResponse(`Party with id ${payload?.id} not found`);
    }

    return {
        type: 'VOTES_UPDATED',
        payload: updateParty,
    }
}


// HANDLE GENERAL
export const handleMessage = (message: string) => {
    try {
        const jsonData: WebSocketMessage = JSON.parse(message);
        console.log({ payload: jsonData });

        const parsedResult = messageSchema.safeParse(jsonData);

        if (!parsedResult.success) {
            console.log({ error: parsedResult.error });
            const errorMessage = parsedResult.error.issues.map(issue => issue.message).join(', ');

            return createErrorResponse(`Validation error: ${errorMessage}`);
        }

        const { type, payload } = parsedResult.data;

        switch (type) {
            case 'ADD_PARTY':
                return handleAddParty(payload);
            case 'UPDATE_PARTY':
                return handleUpdateParty(payload);
            case 'DELETE_PARTY':
                return handleDeleteParty(payload);
            case 'GET_PARTIES':
                return handleGetParties();
            case 'INCREMENT_VOTE':
                return handleIncrementVote(payload);
            case 'DECREMENT_VOTE':
                return handleDecrementVote(payload);
            default:
                return createErrorResponse('Unknown message type');
        }
    } catch (error) {
        return createErrorResponse('Invalid JSON format');
    }
}