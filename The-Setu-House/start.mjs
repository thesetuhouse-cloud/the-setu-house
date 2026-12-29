import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 13) || (major === 23 && minor < 4)) {
  console.error('Please install Node.js 24 or newer from https://nodejs.org/ and try again.');
  process.exit(1);
}

async function main() {
  const {createSite} = await import('./local/site.mjs');
  const site = createSite();
  const server = createServer({requestTimeout: 20000, headersTimeout: 10000}, site.listener());
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Use a PORT from 1 to 65535.');
  const listen = async n => {
    server.listen(n, '127.0.0.1');
    await once(server, 'listening');
  };
  try { await listen(port); }
  catch (error) {
    if (error.code !== 'EADDRINUSE' && error.code !== 'EACCES') throw error;
    await listen(0);
  }
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  console.log('\n  THE SETU HOUSE\n');
  console.log('  Website       ' + url);
  console.log('  Inbox         ' + url + 'enquiries');
  console.log('  Inbox code    ' + site.inboxCode);
  console.log('\n  Keep this window open. Press Ctrl+C to stop the site.');
  console.log('  Enquiries stay in data/enquiries.sqlite on this laptop.\n');
  server.on('close', site.close);
  function stop() {
    server.close();
    server.closeAllConnections();
  }
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  if (process.argv.includes('--open')) {
    const [command, args] = process.platform === 'win32'
      ? ['rundll32.exe', ['url.dll,FileProtocolHandler', url]]
      : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]];
    const child = spawn(command, args, {detached:true, stdio:'ignore', windowsHide:true});
    child.on('error', () => console.log('  Open the website address above in a browser.'));
    child.unref();
  }
}
main().catch(err => {
  console.error('\nUnable to start the site. ' + err.message);
  console.error('Extract the entire ZIP to a writable folder and use Node.js 24 or newer.');
  process.exitCode = 1;
});
