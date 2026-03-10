

import { z } from 'zod';

const typeMessage = z.enum([
    'GET_PARTIES',
    'ADD_PARTY',
    'UPDATE_PARTY',
    'DELETE_PARTY',
    'INCREMENT_VOTE',
    'DECREMENT_VOTE',
]);

const payload = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    color: z.string().optional(),
    borderColor: z.string().optional(),
    votes: z.number().min(0).optional(),
});

export const messageSchema = z.object({
    type: typeMessage,
    payload: payload.optional(),
});


export type MessageParsed = z.infer<typeof messageSchema>;
export type MessagePayload = z.infer<typeof payload>;

