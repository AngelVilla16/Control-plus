import API_URL from './api';

export interface HistorialData{
    id_usuario: number | string;
    glucosa: number;
    momento_glucosa:string;
    sistolica:number;
    diastolica:number;
    momento_presion:string;
}

export interface HistorialResponse{
    id_usuario?:number | string;
    glucosa?:number;
    momento_glucosa?:string;
    sistolica?:number;
    diastolica?:number;
    momento_presion?:string;
    mensaje?:string;

}

export default async function Historial(token?:string):Promise<HistorialResponse[]>{
    try{
        const headers: Record<string, string> = {'Content-Type' : 'application/json'};
        if(token){
            headers['Authorization'] = `Bearer ${token}`;
        }

        const res = await fetch(`${API_URL}/mediciones/historial`,{
            method:'GET',
            headers

        });

        if(!res.ok){
            const errorText = await res.text();
            console.error('Error detallado del backend:', errorText);
            throw new Error(`Error del servidor (${res.status}): ${errorText}`);
        }
        
        const data: HistorialResponse[] = await res.json();
            if(data === null){
                 const textError = 'Aun no hay mediciones registradas';
                return [{mensaje:textError}];
            }
        return data;
    }
    catch(error:any){
        console.error("Error al obtener el historial: ", error);
        throw error;
    }
}