import { Body, Controller, Get, HttpStatus, Param, Post, Query, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { CreatePessoaDto } from './types/pessoas.model';
import { create, isUUIDv4, getpessoa, getsearch, contagempessoas } from './controllers/insertpessoa';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("/pessoas")
  async insertpessoa(
    @Body() body: CreatePessoaDto,
    @Res()  res: Response,
  ){
    
    try{
      let resp = await create(body);
      return res
             .status(201)
             .setHeader("Location", `/pessoas/${resp?.id}`)
             .json(resp)
    } catch(err: any){
      return res.status(422).send()
    }

  }
  
  
  @Get("/pessoas/:id")
  async getpessoa(
    @Param('id') id: string,
    @Res() res: Response
  ){
    if(!isUUIDv4(id)){
      return res.status(400).send()
    }
    const pessoa = await getpessoa(id);
    if(!pessoa) {
      return res.status(404).send()
    }
    
    return res.status(200).json(pessoa);
  }

  @Get("/pessoas")
  async searchterm(
    @Query("t") term: string,
    @Res() res: Response
  ){
    if(!term){
      return res.status(400).send();
    }
    
    const resp = await getsearch(term);
    return res.status(200).json(resp)
  }

  @Get("/contagem-pessoas")
  async contagemfinal(){
    return await contagempessoas()
  }

}
