import useAuth from '@/hooks/useAuth';
import { ApiRequestConfig } from '@/types/api.types';
import { DecodedToken } from '@/types/auth.types';
import apiService from '@/utils/apiService';
import React, { useEffect, useState } from 'react'
import { useCookies } from 'react-cookie';
import { useParams } from 'react-router-dom';
import ChatComponent from '@/components/ui/ChatComponent';

export default function ClassroomChat() {
    const { classroomId } = useParams<{ classroomId: string }>();
    console.log("Classroom ID:", classroomId); // Log the classroom ID to verify it's being passed correctly
    const [cookies] = useCookies();
        const token: string = cookies.token;


    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [messages, setMessages] = useState<{ senderId: number; message: string,senderType:string,timestamp:string }[]>([]);
    const [newMessage, setNewMessage] = useState("");
    let decodedToken: DecodedToken | null = useAuth();

    useEffect( () => {
        const fetchData = async () => {
            const apiRequestConfig:ApiRequestConfig={
                endpoint: 'api/chat/22',//classroom id
                method: 'GET',
                headers: {
                    "X-Authorization": token
                }
            };

            const response = await apiService(apiRequestConfig);
            if(response.data.success){
                console.log("Response Data : ",response.data);
                setMessages(response.data.data);
            }
        }

        fetchData();

        const ws = new WebSocket(`ws://localhost:8080/ws/chat?classroomId=${classroomId}&token=${token}`);

        ws.onopen = () => console.log("Connected to WebSocket");
        ws.onmessage = (event) => {
            const msg = JSON.parse(event.data);
            setMessages((prev) => [...prev, msg]);
        };
        ws.onclose = () => console.log("WebSocket closed");

        setSocket(ws);

        return () => {
            ws.close();
        };
    }, []);

    const sendMessage = (message) => {
        if (socket && message.trim()) {
            const messageData = {
                senderId: decodedToken?.sub,  // Replace with logged-in user ID
                senderType: decodedToken?.role,
                message: message,
                classroomId: 22, // Replace with actual classroom ID
                timestamp: new Date().toISOString()
            };
            socket.send(JSON.stringify(messageData));
            setNewMessage("");
        }
    };
    return (
        <div>
            {/* <h2>Classroom Chat</h2>
            <div>
                {messages.map((msg, index) => (
                    <p key={index}><strong>{msg.senderId}:</strong> {msg.message}</p>
                ))}
            </div>
            <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
            />
            <button onClick={sendMessage}>Send</button> */}

            <ChatComponent currentUserId={decodedToken?.sub} currentUserType={decodedToken?.role.toLowerCase()} onSendMessage={sendMessage} messages={messages}/>
        </div>
    )
}
