import { App as F7App, View } from "framework7-react";
import { QueryProvider, ThemeProvider } from "~app/providers";
import { ThemeSwitcher } from "~features/theme/ui/theme-switcher";
import { Toaster } from "~shared/ui";
import routes from "./routes";

const App = () => {
  return (
    <ThemeProvider>
      <QueryProvider>
        <F7App
          theme="ios"
          routes={routes}
          view={{
            // browserHistory: true,
            // browserHistoryAnimate: true,
            // browserHistoryInitialMatch: true,
            // browserHistoryAnimateOnLoad: true,
            // browserHistoryStoreHistory: true,
            // browserHistoryTabs: "replace",
            iosDynamicNavbar: false,
          }}
          navbar={{
            collapseLargeTitleOnScroll: true,
            snapPageScrollToLargeTitle: true,
            snapPageScrollToTransparentNavbar: true,
          }}
        >
          <ThemeSwitcher />
          <Toaster position="top-center" />
          <View main url="/" className="safe-areas" />
        </F7App>
      </QueryProvider>
    </ThemeProvider>
  );
};

export default App;
