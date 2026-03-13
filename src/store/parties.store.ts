import { createDefaultParties } from "../data/parties.data";
import type { PartidoPolitico } from "../types";

interface PartiesState {
    parties: PartidoPolitico[];
}

export class PartiesStore {

    private state: PartiesState = {
        // parties: [],
        parties: createDefaultParties()
    }

    getAll(): PartidoPolitico[] {
        return this.state.parties;
    }

    findById(id: string): PartidoPolitico | undefined {
        return this.state.parties.find(party => party.id === id);
    }

    add(party: PartidoPolitico): void {
        this.state.parties.push(party);
    }

    remove(id: string): PartidoPolitico | null {
        const party = this.state.parties.find(p => p.id === id);

        if (!party) return null;

        this.state.parties = this.state.parties.filter(p => p.id !== id);

        return party;
    }

    reset(): void {
        this.state.parties = createDefaultParties();
    }


}


