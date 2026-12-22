import InvoiceContainer from "@/app/[locale]/(root)/invoices/invoice-container";
import {Suspense} from "react";

const Page = () => {

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <InvoiceContainer/>
        </Suspense>
    )
}

export default Page;
