import { prisma } from "../config/prisma.singleton";
import { randomUUID } from "node:crypto";

function erro422(): never {
    const err: any = new Error("Unprocessable Entity");
    err.status = 422;
    throw err;
}

export async function create(pessoa: any) {
    try {
        if (!pessoa) erro422();

        const { apelido, nome, nascimento, stack } = pessoa;

        
        if (typeof apelido !== "string" || apelido.length === 0 || apelido.length > 32) erro422();

        // nome
        if (typeof nome !== "string" || nome.length === 0 || nome.length > 100) erro422();

        // nascimento (AAAA-MM-DD)
        if (
            typeof nascimento !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(nascimento) ||
            Number.isNaN(new Date(nascimento).getTime())
        ) erro422();

      
        if (stack !== undefined) {
            if (!Array.isArray(stack) || stack.length === 0) erro422();

            for (const item of stack) {
                if (typeof item !== "string" || item.length === 0 || item.length > 32) {
                    erro422();
                }
            }
        }

        const stackString = Array.isArray(stack) ? stack.join(" ") : "";
        const busca = `${nome} ${apelido} ${stackString}`.toLowerCase();
        const id = randomUUID();

        await prisma.$executeRaw`
            INSERT INTO "Pessoas" (id, apelido, nome, nascimento, stack, busca)
            VALUES (${id}, ${apelido}, ${nome}, ${nascimento}, ${stack}, ${busca})
        `;


        return { id, apelido, nome, nascimento, stack };
    } catch {
        erro422();
    }
}


export async function getpessoa(id: string){
    const res = await prisma.$queryRaw`
    SELECT id, apelido, nome, nascimento, stack
    FROM "Pessoas"
    WHERE id = ${id}
    `

    return res
}

export async function getsearch(t: string) {
  return prisma.$queryRaw`
    SELECT id, apelido, nome, nascimento, stack
    FROM "Pessoas"
    WHERE busca ILIKE '%' || ${t.toLowerCase()} || '%'
    LIMIT 50;
  `;
}




export async function contagempessoas(){
    return await prisma.pessoas.count() 
}



export async function isUUIDv4(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}
