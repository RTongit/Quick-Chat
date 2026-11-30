import { create } from "zustand";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const useChatStore = create((set,get)=>({
    users : [],
    messages : [],
    selectedUser : null,
    isUsersLoading : false,
    usersError : null,
    isMessagesLoading : false,

    getUsers : async ()=> {
        set({isUsersLoading : true, usersError : null})
        try {
            const res = await fetch(`${BACKEND_URL}/api/messages/users`,{
                credentials : "include",
                cache : "no-store"
            })
            const response = await res.json();
            if(!res.ok) {
                throw new Error(response.message || "Could not load contacts.");
            }
            if (!Array.isArray(response)) {
                throw new Error("The contacts response was not valid.");
            }
            set({users : response, usersError : null})
        }
        catch(error) {
            set({usersError : error.message || "Could not load contacts."})
        }
        finally {
            set({isUsersLoading : false});
        }
    },
    
    getMessages : async (userToChatId) => {
        set({isMessagesLoading :true});
        try {
            const res = await fetch(`${BACKEND_URL}/api/messages/chatlog/${userToChatId}`,{
                credentials : "include",
                cache : "no-store",
            })
            const response = await res.json();
            if(!res.ok) {
                throw new Error(response.message || "Failed to fetch Messages");
            }
            set({messages : response})
        }
        catch(error) {
            toast.error(error.message)
        }
        finally {
            set({isMessagesLoading: false});
        }
    },

    sendMessage : async (messageData) =>{
        // Below line is coming from zustand
        const {selectedUser} = get()
        try {
            const res = await fetch(`${BACKEND_URL}/api/messages/sendMessage/${selectedUser._id}`,{
                method : "POST",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify(messageData),
                credentials: "include",
                cache : "no-store",

            });
            const response = await res.json();

            if(!res.ok) {
                throw new Error(response.message || "Failed to send Message");
            }
            set((state)=>({messages : [...state.messages,response]}))
            return response
            
        }
        catch(error) {
            toast.error(error.message)
            return null
        }

    },

    subscribeToMessage : () =>{
        const {selectedUser} = get();
        if(!selectedUser) return;

        const socket =  useAuthStore.getState().socket;

        socket.on("receiveNewMessage",(newMessage)=>{
            // Prevent messages from other chats appearing in the current chat window
            if(newMessage.senderId!=selectedUser._id) return;
            set({messages : [...get().messages,newMessage]})
        });
    },

    unsubscribeFromMessage : () =>{
        const socket = useAuthStore.getState().socket;
        // This stops listening to receiveNewMessage event
        if(!socket) return; 
        socket.off("receiveNewMessage");
    },

    setSelectedUser : (val)=> {
        set({selectedUser:val})
    },
    

}))
