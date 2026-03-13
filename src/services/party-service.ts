import { PartiesStore } from "../store/parties.store";
import type { PartidoPolitico } from "../types";
import { generateUuid } from "../utils/generate-uuid";


class PartyService {


    private readonly partiesStore: PartiesStore;

    constructor() {
        this.partiesStore = new PartiesStore();
    }

    getAll(): PartidoPolitico[] {
        return this.partiesStore.getAll();
    }

    add(name: string, color: string, borderColor: string,): PartidoPolitico {
        const newPartido: PartidoPolitico = {
            id: generateUuid(),
            name,
            color,
            borderColor,
            votes: 0
        }

        this.partiesStore.add(newPartido);
        return newPartido;
    }

    update(id: string, updates: Partial<PartidoPolitico>): PartidoPolitico | null {

        // el party hace referencia directa al objeto del store
        const party = this.partiesStore.findById(id);

        if (!party) {
            return null;
        }
        // todo - revisar sino hacerlo con el if de cada propiedad del partido
        Object.assign(party, updates);

        return party;
    }

    delete(id: string) {
        return this.partiesStore.remove(id);
    }


    incrementVotes(id: string): PartidoPolitico | null {
        const party = this.partiesStore.findById(id);

        if (!party) {
            return null;
        }

        party.votes += 1;
        return party;
    }

    decrementVotes(id: string): PartidoPolitico | null {
        const party = this.partiesStore.findById(id);

        if (!party) {
            return null;
        }

        party.votes -= 1;
        return party;
    }
}


export const partyService = new PartyService();