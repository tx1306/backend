import { IsNotEmpty, IsString } from 'class-validator';  
export class CreatePanCocoDto{     
    @IsString()     
    @IsNotEmpty()     
    fullName:string;
    
}  