export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchByImageInput {
	/** 검색할 이미지 파일입니다. JPEG·PNG·WebP·GIF·BMP를 받으며 최대 50MB입니다. 대상이 화면 가운데에 크게 나온 사진일수록 결과가 정확합니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 이미지로 검색 */
export function searchByImage(input: SearchByImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchByImage(input: SearchByImageInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchByImage;
export default main;
