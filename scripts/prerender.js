const { execFileSync } = require('child_process');
const { run } = require('react-snap');

function findBrowser() {
    const configuredPath = process.env.CHROME_BIN || process.env.PUPPETEER_EXECUTABLE_PATH;
    if (configuredPath && isRunnable(configuredPath)) return configuredPath;

    for (const browser of ['chromium', 'chromium-browser', 'google-chrome']) {
        try {
            const browserPath = execFileSync('which', [browser], { encoding: 'utf8' }).trim();
            if (isRunnable(browserPath)) return browserPath;
        } catch {
            // Try the next common Chrome executable name.
        }
    }

    return undefined;
}

function isRunnable(browserPath) {
    try {
        execFileSync(browserPath, ['--version'], { stdio: 'ignore', timeout: 5000 });
        return true;
    } catch {
        return false;
    }
}

const executablePath = findBrowser();
if (!executablePath) {
    console.warn('No working Chromium or Chrome executable was found; keeping the accessible HTML fallback and skipping prerendering.');
    process.exit(0);
}

const options = {
    puppeteerExecutablePath: executablePath,
    puppeteerArgs: ['--no-sandbox', '--disable-setuid-sandbox'],
};

run(options).catch((error) => {
    console.error('Portfolio prerendering failed:', error);
    process.exitCode = 1;
});
