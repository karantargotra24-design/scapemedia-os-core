import { scoreLead } from './src/services/scoring.ts';
import { templateForIndustry, PIPELINES } from './src/services/pipelines.ts';
import { campaignKpis } from './src/services/recommendations.ts';
import { parseInbound, optKeyword } from './src/lib/whatsappRules.ts';
const now = new Date('2026-01-01T12:00:00Z');
const lead = scoreLead({source:'referral', email:'demo@example.com', budget:5000, interest:'Premium service', createdAt:now, custom:{timeline:'this week'}}, now);
console.log(JSON.stringify({lead, pipeline:PIPELINES[templateForIndustry('services')], metrics:campaignKpis({spend:1000,impressions:10000,clicks:200,leads:20,revenue:4000}), message:parseInbound({type:'text',text:{body:'STOP'}}), consent:optKeyword('STOP')},null,2));
