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

    remove(id: string): boolean {
        const lengthState = this.state.parties.length;
        this.state.parties = this.state.parties.filter(party => party.id !== id);
        return this.state.parties.length < lengthState;
    }

    reset(): void {
        this.state.parties = createDefaultParties();
    }


}


