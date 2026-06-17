<?php

namespace App\Proxy;

class SujetoReal extends Sujeto {
    public function Peticion(string $url, string $method, $data = null): string {
        $ch = curl_init($url);
        
        // Filtrar headers originales para evitar conflictos (especialmente 'Host')
        $headers = [];
        $excludeHeaders = ['host', 'content-length', 'connection'];
        
        // Si los datos son un arreglo (cURL genera su propio boundary multipart, bloqueamos la cabecera vieja)
        if (is_array($data)) {
            $excludeHeaders[] = 'content-type';
        }
        
        foreach (getallheaders() as $key => $value) {
            if (!in_array(strtolower($key), $excludeHeaders)) {
                $headers[] = "$key: $value";
            }
        }

        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        
        if ($data && ($method === 'POST' || $method === 'PUT')) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
        }

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        
        if (curl_errno($ch)) {
            http_response_code(502);
            $errorMsg = json_encode(['error' => 'Error de conexión con el microservicio: ' . curl_error($ch)]);
            curl_close($ch);
            echo $errorMsg;
            exit();
        }

        curl_close($ch);
        http_response_code($httpCode);
        return $response;
    }
}
