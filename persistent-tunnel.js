import localtunnel from 'localtunnel';

async function startTunnel() {
  try {
    const tunnel = await localtunnel({ port: 5173, subdomain: 'nextgen-live-rate-app' });
    console.log('\n======================================================\n');
    console.log('🚀 SUCCESS! Your permanent deployment link is:');
    console.log('👉 ' + tunnel.url);
    console.log('\n======================================================\n');

    tunnel.on('close', () => {
      console.log('Tunnel dropped! Restarting immediately...');
      setTimeout(startTunnel, 1000);
    });
  } catch (err) {
    console.log('Error creating tunnel, retrying in 2 seconds...', err.message);
    setTimeout(startTunnel, 2000);
  }
}

startTunnel();
