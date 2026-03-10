
export interface PartidoPolitico {
    id: string;
    name: string;
    color: string;
    borderColor: string;
    votes: number;
}

export interface WebSocketMessage {
    type: MessageType;
    payload: unknown;
}

// todo - definir el payload del websocket message.

export type MessageType =
    | 'GET_PARTIES'
    | 'ADD_PARTY'
    | 'UPDATE_PARTY'
    | 'DELETE_PARTY'
    | 'INCREMENT_VOTE'
    | 'DECREMENT_VOTE';


export interface WebSocketResponse {
    type: ResponseType;
    payload: unknown;
}

export type ResponseType =
    'PARTIES_LIST' |
    'PARTY_ADDED' |
    'PARTY_UPDATED' |
    'PARTY_DELETED' |
    'VOTES_UPDATED' |
    'ERROR';

export interface WebSocketData {
    clientId: string;
}

