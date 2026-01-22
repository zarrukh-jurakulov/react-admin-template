import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import {ReactQueryDevtools} from '@tanstack/react-query-devtools';
import RouterWrapper from "./router";

const client = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={client}>
            <RouterWrapper />
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    )
}

export default App
