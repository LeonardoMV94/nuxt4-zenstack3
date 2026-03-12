import { useClientQueries } from '@zenstackhq/tanstack-query/vue';
import { schema } from '~~/zenstack/schema';

export const client = useClientQueries(schema, {
    endpoint: 'http://localhost:3000/api/model',
});