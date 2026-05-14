/*
estudiante_id,
monto,
diaPago,
metodo,
status,
numeroReferencia,
*/


import { schema, model } from "mongoose"

const MatriculaSchema = new schema(
    {
        estudiante_id: { type: String },
        monto: { type: String },
        diaPago: { type: Date },
        Metodo: { type: String },
        isAvailable: { type: String },
        numeroReferencia: { type: Number },
    },
    {
        timestamps: true,
        strict: false,
    }
)

export default model("matriculas", MatriculaSchema)