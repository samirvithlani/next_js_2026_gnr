import CreateUserComponent from "@/components/UserCreateComponent";
import { Suspense } from "react";

export default function CreateUserPage(){
 
    return<main>
        <Suspense fallback={<p>FORM LOADING...</p>}>
            <CreateUserComponent></CreateUserComponent>
        </Suspense>
    </main>
}