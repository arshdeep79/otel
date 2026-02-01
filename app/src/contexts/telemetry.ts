/* document-load.ts|js file - the code is the same for both the languages */
import {
    ConsoleSpanExporter,
    SimpleSpanProcessor,
} from '@opentelemetry/sdk-trace-base';
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { DocumentLoadInstrumentation } from '@opentelemetry/instrumentation-document-load';
import { ZoneContextManager } from '@opentelemetry/context-zone';
import { registerInstrumentations } from '@opentelemetry/instrumentation';

export class TelemetryInitializer {
    private provider: WebTracerProvider | null = null;

    /**
     * Initialize OpenTelemetry with document load instrumentation
     */
    init(): void {
        if (this.provider) {
            console.warn('Telemetry already initialized');
            return;
        }

        this.provider = new WebTracerProvider({
            spanProcessors: [new SimpleSpanProcessor(new ConsoleSpanExporter())],
        });

        this.provider.register({
            // Changing default contextManager to use ZoneContextManager - supports asynchronous operations - optional
            contextManager: new ZoneContextManager(),
        });

        // Registering instrumentations
        registerInstrumentations({
            instrumentations: [
                new DocumentLoadInstrumentation()
            ],
        });
    }

    /**
     * Get the initialized provider
     */
    getProvider(): WebTracerProvider | null {
        return this.provider;
    }

    /**
     * Check if telemetry is initialized
     */
    isInitialized(): boolean {
        return this.provider !== null;
    }
}

// Create a singleton instance
export const telemetry = new TelemetryInitializer();