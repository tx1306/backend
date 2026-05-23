import { Controller, Get,Post, Body, Param, ParseIntPipe, Patch,  Delete, HttpCode } from '@nestjs/common';
import {PancocoService} from './pancoco.service';
import {CreatePanCocoDto} from './dto/create-pancoco.dto';
import { UpdatePanCocoDto} from './dto/update-pancoco.dto'


@Controller('pancocos')
export class PancocoController {
    constructor(private readonly pancocoService: PancocoService) { } 
   
    @Get()
    list(){
        return this.pancocoService.findAll();
    }

     @Post()
        create(@Body() dto: CreatePanCocoDto){
           return this.pancocoService.create(dto);
        }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.pancocoService.findOne(id);
    }
    @Patch(':id')     
         update(         
            @Param('id', ParseIntPipe) id: number,        
            @Body() dto: UpdatePanCocoDto
         ) {         
            return this.pancocoService.update(id, dto);     
        } 

     @Delete(':id')     
     @HttpCode(204)     
     remove(@Param('id', ParseIntPipe) id: number) {         
        this.pancocoService.remove(id);     }         



    



}
