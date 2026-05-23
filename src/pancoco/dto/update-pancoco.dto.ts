import { PartialType } from '@nestjs/mapped-types'; 
import { CreatePanCocoDto } from './create-pancoco.dto';

export class UpdatePanCocoDto extends PartialType(CreatePanCocoDto) { 
    
}