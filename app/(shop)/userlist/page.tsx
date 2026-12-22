import UserListComponent from "@/components/UserListComponent";
import { Suspense } from "react";

export default function UserListPage(){

    return <Suspense fallback={<p>USer list loading</p>}>
            <UserListComponent></UserListComponent>
    </Suspense>
}