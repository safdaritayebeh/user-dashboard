import { User } from "../lib/definitions";

export function createMockUser(overrides: Partial<User> = {}): User {
  return {
    gender: "male",
    name: { title: "Mr", first: "John", last: "Doe" },
    email: "john.doe@example.com",
    phone: "123-456-7890",
    cell: "098-765-4321",
    dob: { date: "1990-01-01T00:00:00Z", age: 33 },
    id: { name: "SSN", value: "123-45-6789" },
    login: {
      uuid: "abcd-1234",
      username: "johndoe",
      password: "password123",
      salt: "salt123",
      md5: "md5hash",
      sha1: "sha1hash",
      sha256: "sha256hash",
    },
    nat: "US",
    location: {
      street: { number: 123, name: "Main St" },
      city: "New York",
      state: "NY",
      country: "United States",
      postcode: "10001",
      coordinates: { latitude: "40.7128", longitude: "-74.0060" },
      timezone: { offset: "-5:00", description: "Eastern Time" },
    },
    picture: {
      large: "https://via.placeholder.com/300",
      medium: "https://via.placeholder.com/150",
      thumbnail: "https://via.placeholder.com/50",
    },
    registered: { date: "2020-01-01T00:00:00Z", age: 3 },
    ...overrides,
  };
}
