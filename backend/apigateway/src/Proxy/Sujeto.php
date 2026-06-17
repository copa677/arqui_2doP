<?php

namespace App\Proxy;

abstract class Sujeto {
    abstract public function Peticion(string $url, string $method, $data = null): string;
}
