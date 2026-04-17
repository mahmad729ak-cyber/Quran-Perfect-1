import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SettingsProvider } from "@/context/SettingsContext";
import BottomNav from "@/components/BottomNav";
import Home from "@/pages/Home";
import SurahList from "@/pages/SurahList";
import ParaList from "@/pages/ParaList";
import QuranReader from "@/pages/QuranReader";
import HadeesList from "@/pages/HadeesList";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/surahs" component={SurahList} />
        <Route path="/paras" component={ParaList} />
        <Route path="/surah/:id" component={QuranReader} />
        <Route path="/hadees" component={HadeesList} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
      <BottomNav />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </SettingsProvider>
    </QueryClientProvider>
  );
}

export default App;
