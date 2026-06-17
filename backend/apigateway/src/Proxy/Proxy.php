<?php

namespace App\Proxy;

use App\Middleware\AuthMiddleware;

class Proxy extends Sujeto {
    private SujetoReal $sujetoReal;
    private bool $isPublic;

    public function __construct(SujetoReal $sujetoReal, bool $isPublic = false) {
        $this->sujetoReal = $sujetoReal;
        $this->isPublic = $isPublic;
    }

    public function Peticion(string $url, string $method, $data = null): string {
        // Si no es una ruta pública, interceptar y aplicar la validación de autenticación
        if (!$this->isPublic) {
            AuthMiddleware::handle();
        }

        // Delegar la petición al Sujeto Real
        return $this->sujetoReal->Peticion($url, $method, $data);
    }
}
