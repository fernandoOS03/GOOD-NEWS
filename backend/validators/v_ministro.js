import { z } from 'zod';

export const ministroSchema = z.object({
    nombres: z.string().min(2, "El nombre es muy corto").max(40),
    apellidos: z.string().min(2, "El apellido es muy corto").max(80),
    fotoUrl: z.string().url("Debe ser una url valida"),
    nroTelefono: z.string().max(20).optional(),
    cargoId : z.number().int().positive(),
    sedeId : z.number().int().positive(),

});