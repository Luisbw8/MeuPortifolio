import { NextResponse } from "next/server";
import {Resend} from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request){
    try{
        const {name, email, message} = await request.json();
        
        if(!name || !email || !message) {
            return NextResponse.json(
                {error: "Todos os campos são obrigatórios."},
                {status: 400}
            );
        }
        await resend.emails.send({
            from: "Portfolio <onboarding@resend.dev>",
            to: ["luisoctaviobarcelos7@gmail.com"],
            replyTo: email,
            subject:`Novo contato de ${name}`,
            html: `
            <h2>Novo contato pelo Portfólio</h2>

            <p><strong>Nome:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>

            <p><strong>Mensagem:</strong></p>
             <p>${message}</p>
             `,
        });

        return NextResponse.json({
            success:true,
        });
    } catch(error){
        console.error(error);
        return NextResponse.json(
            {error: "Erro ao enviar email."},
            {status: 500}
        );
    }
}