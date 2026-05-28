import { AdditionCommand } from "../domain/domain.types";

import { randomUUID } from "node:crypto";

const CONCURRENCY = 5;
const PROCESS_TIME = 10 * 1000;

export type ProcessStatus = "queued" | "processing" | "finished" | "not_found";

export class ProcessService {
    private queue = new Map<string, AdditionCommand>();
    private processing = new Map<string, AdditionCommand>();
    private finished = new Map<string, number>();

    add({ a, b }: AdditionCommand): string {
        const processId = randomUUID();
        this.queue.set(processId, { a, b });
        this.schedule();
        return processId;
    }

    checkCurrentStatus(id: string): ProcessStatus {
        if (this.processing.has(id)) return "processing";
        if (this.queue.has(id)) return "queued";
        if (this.finished.has(id)) return "finished";
        return "not_found";
    }

    checkFinalizedStatus(id: string): { ready: boolean; result?: number } {
        if (this.finished.has(id)) return { ready: true, result: this.finished.get(id)! };
        return { ready: false };
    }

    private schedule() {
        while (this.processing.size < CONCURRENCY && this.queue.size > 0) {
            const [id, payload] = this.queue.entries().next().value!;
            this.queue.delete(id);
            this.processing.set(id, payload);

            setTimeout(() => {
                this.processing.delete(id);
                this.finished.set(id, payload.a + payload.b);
                this.schedule();
            }, PROCESS_TIME);
        }
    }
}
