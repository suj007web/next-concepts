import { Suspense, use } from "react";

interface User{
    id : number;
    firstName : string;
    lastName : string;
}

interface UserResponse{
    users : User[];
}

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
function getUsers() : Promise<UserResponse>{
    return fetch("https://dummyjson.com/users")
        .then(response => {
            if(!response.ok){
                throw new Error("Failed to fetch users");
            }
            return response.json();
        });
}

function UseHookExample(){
    const usersPromise = getUsers();
    return (
        <div>
            <h1>Hooks example</h1>
            <Suspense
                fallback={<div>Loading users...</div>}
            >

                <UsersList usersPromise = {usersPromise}/>   
            </Suspense>
        </div>
    )
}

function UsersList({usersPromise} : {usersPromise : Promise<UserResponse>}){
    const getUsers = use(usersPromise);
    return (
        <div>
            {
                getUsers.users.map(user => (
                    <div key={user.id} className="border p-4 mb-2">
                        <h2 className="text-xl font-semibold">{user.firstName} {user.lastName}</h2>
                    </div>
                ))
            }
        </div>
    )
}

export default UseHookExample;