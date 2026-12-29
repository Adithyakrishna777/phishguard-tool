export interface AnalysisResult {
  score: number; // 0 to 100
  level: 'Safe' | 'Warning' | 'Danger';
  redFlags: string[];
  recommendation: string;
}

const URGENCY_KEYWORDS = [
  'immediate', 'urgent', 'action required', 'final notice', 'suspended',
  'deactivated', 'expired', 'compromised', 'unauthorized login'
];

const FINANCIAL_KEYWORDS = [
  'wire transfer', 'gift card', 'invoice', 'payment required', 'bank details',
  'lottery', 'inheritance', 'tax refund', 'crypto', 'bitcoin'
];

const GENERIC_GREETINGS = [
  'dear customer', 'dear valued member', 'dear user', 'to whom it may concern'
];

export function analyzeEmail(body: string): AnalysisResult {
  const content = body.toLowerCase();
  const redFlags: string[] = [];
  let score = 0;

  // Check for Urgency
  const foundUrgency = URGENCY_KEYWORDS.filter(word => content.includes(word));
  if (foundUrgency.length > 0) {
    score += foundUrgency.length * 15;
    redFlags.push(`Urgency detected: "${foundUrgency.slice(0, 3).join(', ')}"`);
  }

  // Check for Financial Scams
  const foundFinancial = FINANCIAL_KEYWORDS.filter(word => content.includes(word));
  if (foundFinancial.length > 0) {
    score += foundFinancial.length * 20;
    redFlags.push(`Financial indicators: "${foundFinancial.slice(0, 3).join(', ')}"`);
  }

  // Check for Generic Greetings
  const foundGreetings = GENERIC_GREETINGS.filter(word => content.includes(word));
  if (foundGreetings.length > 0) {
    score += 10;
    redFlags.push('Generic greeting used instead of your name.');
  }

  // Check for suspicious link patterns (basic regex)
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = content.match(urlRegex) || [];
  if (urls.length > 3) {
    score += 15;
    redFlags.push('High number of links detected.');
  }

  // Cap the score at 100
  score = Math.min(score, 100);

  let level: 'Safe' | 'Warning' | 'Danger' = 'Safe';
  let recommendation = 'This email appears safe, but always be cautious.';

  if (score > 60) {
    level = 'Danger';
    recommendation = 'Extremely suspicious. Do not click links or provide info. Delete and report.';
  } else if (score > 20) {
    level = 'Warning';
    recommendation = 'Potential red flags detected. Verify the sender before taking action.';
  }

  return { score, level, redFlags, recommendation };
}
