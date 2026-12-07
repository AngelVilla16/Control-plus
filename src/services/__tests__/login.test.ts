// Este es un archivo de pruebas (test) para la función login.
// Un "test" sirve para verificar automáticamente que nuestro código funciona bien.
//
// Para correr los tests necesitás instalar Jest:
//   npx expo install jest jest-expo @testing-library/jest-native
// Y agregar en package.json:
//   "scripts": { "test": "jest" }
//
// Luego se ejecuta con: npm test

// Importamos la función que queremos probar
import login from "../login";

// jest.mock nos permite simular (mockear) el fetch para no hacer llamadas reales a internet.
// Así el test es rápido y no depende del servidor.
const mockFetch = jest.fn();
global.fetch = mockFetch as any;

// describe agrupa varios tests relacionados bajo un mismo nombre
describe("login", () => {
  // beforeEach se ejecuta antes de cada test, para limpiar el mock
  beforeEach(() => {
    mockFetch.mockReset();
  });

  // it/test define un caso de prueba individual
  // "debería retornar los datos del usuario cuando el login es exitoso"
  it("devuelve los datos del usuario cuando el login es exitoso", async () => {
    // Simulamos una respuesta exitosa del servidor
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        mensaje: "Login exitoso",
        correo: "test@test.com",
        id_usuario: 1,
        perfil_completo: true,
      }),
    });

    const resultado = await login({
      correo: "test@test.com",
      contrasena: "123456",
    });

    // expect verifica que el resultado sea el esperado
    expect(resultado.correo).toBe("test@test.com");
    expect(resultado.id_usuario).toBe(1);
    expect(resultado.perfil_completo).toBe(true);

    // Verificamos que fetch se llamó con la URL y opciones correctas
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/auth/login"),
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })
    );
  });

  it("lanza un error cuando el login falla", async () => {
    // Simulamos una respuesta de error del servidor
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ mensaje: "Credenciales inválidas" }),
    });

    // expect(...).rejects verifica que la función lanza un error
    await expect(
      login({ correo: "test@test.com", contrasena: "mal" })
    ).rejects.toThrow("Credenciales inválidas");
  });

  it("lanza un error si no hay conexión", async () => {
    // Simulamos un error de red
    mockFetch.mockRejectedValueOnce(new Error("Network error"));

    await expect(
      login({ correo: "test@test.com", contrasena: "123456" })
    ).rejects.toThrow("Network error");
  });
});
