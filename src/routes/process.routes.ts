import { FastifyInstance } from "fastify";
import { ProcessService } from "../services/ProcessService.service";
import { AdditionCommand } from "../domain/domain.types";


export interface  ProcessRoutesOptions{
    processService: ProcessService
}

export function ProcessRoutes(fastify: FastifyInstance, {processService}: ProcessRoutesOptions){

    fastify.post("/add", (req, res)=>{

        const parsed = AdditionCommand.safeParse(req.body)
        if(!parsed.success){
            return res.code(400).send({code:400, errors: parsed.error.issues})
        }

        const processId = processService.add(parsed.data)

        return res.code(200).send({code:200, processId})

    })

     fastify.get<{Params:{id:string}}>("/runningProcess/:id", (req, res)=>{

        const id = req.params.id
        const status = processService.checkCurrentStatus(id)

        return res.code(200).send({status})

    })

     fastify.get<{Params:{id:string}}>("/finishedProcess/:id", (req, res)=>{
        const id = req.params.id

        const result = processService.checkFinalizedStatus(id)

        return res.code(200).send(result)

    })


}
