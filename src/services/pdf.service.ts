import puppeteer, { Browser } from 'puppeteer-core';
import { injectable } from 'tsyringe';
import * as fs from 'fs';
import * as os from 'os';

@injectable()
export class PdfService {
    private browser: Browser | null = null;

    /**
     * Detect the locally installed Chrome on Windows.
     */
    private getWindowsChromePath(): string | undefined {
        const windowsPaths = [
            process.env['PROGRAMFILES(X86)'] + '\\Google\\Chrome\\Application\\chrome.exe',
            process.env['PROGRAMFILES'] + '\\Google\\Chrome\\Application\\chrome.exe',
            process.env['LOCALAPPDATA'] + '\\Google\\Chrome\\Application\\chrome.exe',
        ];
        return windowsPaths.find((p) => fs.existsSync(p));
    }

    private async getBrowser() {
        if (this.browser && this.browser.connected) {
            return this.browser;
        }

        const isWindows = os.platform() === 'win32';
        let executablePath: string;
        let launchArgs: string[];

        if (isWindows) {
            // Local Windows development — use system Chrome
            const chromePath = this.getWindowsChromePath();
            if (!chromePath) {
                throw new Error('Chrome not found on Windows. Please install Google Chrome.');
            }
            executablePath = chromePath;
            launchArgs = [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--font-render-hinting=none',
            ];
        } else {
            // Linux / Render.com — use bundled @sparticuz/chromium
            const chromium = (await import('@sparticuz/chromium')).default;
            executablePath = await chromium.executablePath();
            launchArgs = chromium.args;
        }

        console.log(`[PdfService] Using Chrome at: ${executablePath}`);

        this.browser = await puppeteer.launch({
            headless: true,
            executablePath,
            args: launchArgs,
        });

        return this.browser;
    }

    /**
     * Generates a PDF buffer from HTML content.
     * @param html The HTML content to convert.
     */
    public async generatePdf(html: string, pageSize: string = 'A4'): Promise<Buffer> {
        const browser = await this.getBrowser();
        const page = await browser.newPage();

        try {
            // Set content and wait for network idle to ensure fonts/images are loaded
            await page.setContent(html, { waitUntil: 'networkidle0' });

            // Generate PDF
            const pdfOptions: any = {
                printBackground: true,
                margin: {
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
                },
            };

            if (pageSize === 'idcard') {
                pdfOptions.width = '86mm';
                pdfOptions.height = '140mm';
                await page.addStyleTag({
                    content: `
                        @page { size: 86mm 140mm; margin: 0; }
                        @media print {
                            body {
                                margin: 0 !important;
                                padding: 0 !important;
                                display: block !important;
                                background: white !important;
                            }
                        }
                    `
                });
            } else {
                pdfOptions.format = (pageSize as any) || 'A4';
                await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
                await page.addStyleTag({
                    content: `
                        @page { size: ${pdfOptions.format}; margin: 0; }
                    `
                });
            }

            const pdfBuffer = await page.pdf(pdfOptions);

            return Buffer.from(pdfBuffer);
        } finally {
            await page.close();
        }
    }

    public async closeBrowser() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }
}
