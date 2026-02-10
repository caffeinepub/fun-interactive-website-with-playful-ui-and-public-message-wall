import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    id: bigint;
    content: string;
    timestamp: bigint;
}
export interface backendInterface {
    getMaxLength(): Promise<bigint>;
    getMessages(): Promise<Array<Message>>;
    sendMessage(text: string): Promise<void>;
}
