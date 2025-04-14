import type { UserModel } from "../models/UserModel";
import type { UserRepository } from "../repositories/UserRepository";

export class ProfileUseCase {
  constructor(private userRepository: UserRepository) {}

  async get(id: string): Promise<UserModel> {
    return await this.userRepository.getUserById(id);
  }

  async update(id: string, data: { name: string }): Promise<void> {
    await this.userRepository.updateUser(id, { name: data.name });
  }
}
