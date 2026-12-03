const fs = require('fs');

const filePath = 'D:\\TSDownloader\\personal software\\for claude\\bank-posting-app\\server\\Code.gs';

const content = fs.readFileSync(filePath, 'utf8');

// Add pullAll case to route
const oldRoute = `    case 'pull':           return pullOrg(b);
    default:               return { error: 'Unknown action: ' + b.action };`;

const newRoute = `    case 'pull':           return pullOrg(b);
    case 'pullAll':        return pullAll(b);
    default:               return { error: 'Unknown action: ' + b.action };`;

// Add pullAll function before pullOrg
const pullAllFunc = `
function pullAll(b) {
  const u = sessionUser(b.token);
  const org = loadOrg(u.orgId);
  const scoped = (r) => !allowedConcern(u) || inScope(u, concernOfLedger(org, r.ledger));
  return {
    ok: true, rev: org.rev, full: true, updatedAt: org.updatedAt, me: publicUser(u),
    data: {
      entries: org.entries.filter(scoped),
      removed: [],
      banks: org.banks,
      concerns: org.concerns,
      heads: org.heads,
      uploads: org.uploads,
      specialRules: org.specialRules,
      reconCorr: org.reconCorr,
      settings: org.settings
    }
  };
}

`;

const insertPos = content.indexOf('function pullOrg(b)');
if (insertPos >= 0) {
    const newContent = content.slice(0, insertPos) + pullAllFunc + content.slice(insertPos);
    const finalContent = newContent.replace(oldRoute, newRoute);
    fs.writeFileSync(filePath, finalContent, 'utf8');
    console.log('SUCCESS: Added pullAll function');
} else {
    console.log('ERROR: Could not find pullOrg function');
}