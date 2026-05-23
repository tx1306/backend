import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePanCocoDto} from './dto/create-pancoco.dto';
import { UpdatePanCocoDto } from './dto/update-pancoco.dto';
import { Pancoco } from './entities/pancoco.entity';

@Injectable()
export class PancocoService {
    private pancoco: Pancoco[] = [];
    private nextId = 1;
    create(dto: CreatePanCocoDto): Pancoco {
        const newPancoco: Pancoco = {
            id: this.nextId++,
            fullName: dto.fullName,
            isActive: true,
            createdAt: new Date().toISOString(),
        };
        this.pancoco.push(newPancoco);
        return newPancoco;
    }
    findAll(): Pancoco[] {
        return this.pancoco;

    }
    findOne(id: number): Pancoco {
        const found = this.pancoco.find(c => c.id === id);
        if (!found) throw new NotFoundException(`Customer ${id} no existe`);
        return found;
    }
    update(id: number, dto: UpdatePanCocoDto): Pancoco {
        const pancoco = this.findOne(id);
        Object.assign(pancoco, dto);
        return pancoco;
    }
    remove(id: number): void {
        const idx = this.pancoco.findIndex(c => c.id === id);
        if (idx === -1) throw new NotFoundException(`Pancoco ${id} no existe`);
        this.pancoco.splice(idx, 1);
    }
}    
