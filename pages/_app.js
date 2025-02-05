import Layout from "@/components/Layout";
import { SWRConfig } from "swr";

const fetcher = async (...args) => {
  const response = await fetch(...args);
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }
  return response.json();
};

function MyApp({ Component, pageProps }) {
  //   This is the main application component in Next.js. It's where you can customize how your app behaves and renders.
  // Component: Represents the active page (the component corresponding to the current route).
  // pageProps: Contains any props that were preloaded for the page, allowing you to pass them to the active component.
  
  return (
    <SWRConfig value={{ fetcher }}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </SWRConfig>

// <SWRConfig value={{ fetcher }}>: This wraps your entire application and makes the fetcher function available globally to all SWR hooks in your components. This means any component that uses SWR to fetch data will use this fetcher function by default.
// <Layout>: This component wraps around the current page (Component), ensuring that any layout structure (like navigation) is consistent across different pages.
// <Component {...pageProps} />: This renders the specific page component for the current route and passes any necessary props to it.
  );
}

export default MyApp;
