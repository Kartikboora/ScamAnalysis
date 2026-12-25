import { env, createExecutionContext, waitOnExecutionContext, SELF } from 'cloudflare:test';
import { describe, it, expect } from 'vitest';
import worker from '../src/index';

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

describe('ScamLens worker', () => {
	it('serves a health check on the root path', async () => {
		const request = new IncomingRequest('http://example.com/');
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);

		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({
			status: 'ok',
			service: 'ScamLens API',
		});
	});

	it('rejects unsupported methods', async () => {
		const response = await SELF.fetch('https://example.com/', { method: 'PUT' });
		expect(response.status).toBe(405);
	});
});
