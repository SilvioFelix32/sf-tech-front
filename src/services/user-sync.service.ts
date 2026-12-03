import { userService } from "./user-service";
import { authService } from "./auth.service";
import { User } from "../interfaces/IUser";
import { CustomError, ErrorTypes } from "@/errors/errorHandler";
import { ICreateUserRequest, IDbUser, AddressTypeEnum, AddressPreferenceEnum } from "../interfaces/IDbUser";
import { getCookie, setCookie } from "./cookie-service";
import { addressService } from "./address-service";
import { faker } from "@faker-js/faker";
import { logger } from "../utils/logger";

const SYNC_CACHE_PREFIX = "user_synced_";
const SYNC_CACHE_EXPIRY = 60 * 60 * 24 * 30;

function isUserSynced(user_id: string): boolean {
  if (typeof window === "undefined") return false;
  const cacheKey = `${SYNC_CACHE_PREFIX}${user_id}`;
  return !!getCookie(cacheKey);
}

function setUserSynced(user_id: string): void {
  if (typeof window === "undefined") return;
  const cacheKey = `${SYNC_CACHE_PREFIX}${user_id}`;
  setCookie(cacheKey, "true", {
    expires: SYNC_CACHE_EXPIRY,
  });
}

function mapUserToDbUser(user: User): ICreateUserRequest {
  const cpf = faker.string.numeric(11);
  const ddd = faker.string.numeric(2);
  const phoneNumber = faker.string.numeric(9);
  const cellphone = `(${ddd}) ${phoneNumber.substring(0, 5)}-${phoneNumber.substring(5)}`;
  const birthdate = faker.date.birthdate({ min: 18, max: 80, mode: "age" }).toISOString().split("T")[0];

  return {
    user_id: user.user_id,
    first_name: user.name || faker.person.firstName(),
    last_name: user.lastName || faker.person.lastName(),
    email: user.email,
    cpf,
    cellphone,
    birthdate,
    gender: "Other",
  };
}

function createFakeAddress(user_id: string) {
  const cepNumbers = faker.string.numeric(8);
  const cep = `${cepNumbers.substring(0, 5)}-${cepNumbers.substring(5)}`;
  
  return {
    user_id,
    address_type: "House" as AddressTypeEnum,
    address_preference: "Primary" as AddressPreferenceEnum,
    street: faker.location.street(),
    number: faker.location.buildingNumber(),
    neighborhood: faker.location.county(),
    city: faker.location.city(),
    cep,
  };
}

async function createUserInDb(user: User): Promise<IDbUser> {
  if (!user.user_id) {
    throw new Error("user_id é obrigatório para criar usuário no banco");
  }

  const userData = mapUserToDbUser(user);
  const createdUser = await userService.create(userData);
  
  try {
    const fakeAddress = createFakeAddress(user.user_id);
    await addressService.create(fakeAddress);
  } catch (error) {
    logger.error("UserSyncService.createUserInDb() - Failed to create fake address", {
      error,
    });
  }
  
  return createdUser;
}

export async function syncUserWithDb(user_id: string): Promise<void> {
  try {
    if (!user_id) {
      return;
    }

    if (isUserSynced(user_id)) {
      return;
    }

    try {
      const userExists = await userService.findById(user_id);
      if (userExists) {
        setUserSynced(user_id);
        return;
      }
    } catch (error: unknown) {
      if (error instanceof CustomError && error.code === ErrorTypes.NotFound) {
        try {
          const currentUser = await authService.getCurrentUser();
          if (currentUser && currentUser.user_id === user_id) {
            await createUserInDb(currentUser);
            setUserSynced(user_id);
          }
        } catch (createError: unknown) {
          if (createError instanceof CustomError && createError.code === ErrorTypes.UserAlreadyExists) {
            setUserSynced(user_id);
          } else {
            throw createError;
          }
        }
      } else {
        throw error;
      }
    }
  } catch (error: unknown) {
    logger.error("UserSyncService.syncUserWithDb() - Synchronization failed", {
      error,
    });
  }
}
