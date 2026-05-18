import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const noiVersion = '0.4.0';

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description={siteConfig.tagline}
      wrapperClassName="bg-amber-200/30 dark:bg-slate-700/50"
    >
      <main className="p-10 text-center max-w-[960px] m-auto">
        <h1 className="font-bold text-4xl mb-2">Noi</h1>
        <p className="text-md font-bold mb-10">{siteConfig.tagline}</p>
        
        <div className="mb-8">
          <Link
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300 inline-block"
            to="/docs/getting-started">
            Get Started
          </Link>
        </div>
        
        <div className="flex gap-10 justify-center items-end flex-row max-w-[560px] m-auto mb-12">
          <div className="flex flex-col items-center gap-1 basis-1/2">
            <img src="/os/windows-logo.png" className="w-[40px] sm:w-[60px]" />
            <div className="font-bold">Windows</div>
            <div className="flex gap-2 justify-center">
              <a 
                href={`https://github.com/lencx/Noi/releases/download/v${noiVersion}/Noi-win32-x64-${noiVersion}-setup.exe`}
                className="text-blue-600 hover:text-blue-800 transition-colors duration-300"
              >
                Download x64
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 basis-1/2">
            <img src="/os/linux-logo.png" className="w-[40px] sm:w-[60px]" />
            <div className="font-bold">Linux</div>
            <div className="flex gap-2 justify-center flex-wrap">
              <a 
                href={`https://github.com/lencx/Noi/releases/download/v${noiVersion}/Noi_linux_${noiVersion}.AppImage`}
                className="text-blue-600 hover:text-blue-800 transition-colors duration-300"
              >
                AppImage
              </a>
              <a 
                href={`https://github.com/lencx/Noi/releases/download/v${noiVersion}/noi_linux_amd64_${noiVersion}.deb`}
                className="text-blue-600 hover:text-blue-800 transition-colors duration-300"
              >
                amd64.deb
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg mb-12">
          <h2 className="text-2xl font-bold mb-4">🔥 Key Features</h2>
          <div className="text-left">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Browser Integration:</strong> Includes curated AI websites and allows adding any URL.</li>
              <li><strong>Prompts Management:</strong> Customize, synchronize, and batch manage your prompts.</li>
              <li><strong>Noi Ask:</strong> Send batch messages to multiple AI chats simultaneously.</li>
              <li><strong>Themes:</strong> Choose between Light, Dark, System, Monochromatic, and Frosted Texture.</li>
              <li><strong>Noi Cache Mode:</strong> Quick swapping between cached links without traditional browser tabs.</li>
              <li><strong>Cookie Data Isolation:</strong> Use multiple accounts on the same website.</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">Preview</h2>
        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 max-w-[960px] m-auto">
          <img className="rounded-lg shadow-lg" src="/readme/noi-theme-dark-1.png" />
          <img className="rounded-lg shadow-lg" src="/readme/noi-theme-dark-2.png" />
          <img className="rounded-lg shadow-lg" src="/readme/noi-theme-light-1.png" />
          <img className="rounded-lg shadow-lg" src="/readme/noi-theme-light-2.png" />
          <img className="rounded-lg shadow-lg" src="/readme/noi-settings.png" />
          <img className="rounded-lg shadow-lg" src="/readme/noi-prompts.png" />
        </div>
      </main>
    </Layout>
  );
}