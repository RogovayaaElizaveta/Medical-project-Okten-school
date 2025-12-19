/**
 * DTO for creating doctor
 * Doctor must belong to at least one clinic and provide at least one service
 */
export interface CreateDoctorDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;

  /**
   * Clinics where doctor works
   */
  clinicIds: string[];

  /**
   * Services provided by doctor
   */
  serviceIds: string[];
}

/**
 * DTO for searching doctors
 */
export interface GetDoctorsQueryDto {
  /**
   * Search by firstName, lastName, phone or email
   */
  search?: string;

  /**
   * Filter by clinic
   */
  clinicId?: string;

  /**
   * Filter by service
   */
  serviceId?: string;

  /**
   * Sorting field
   */
  sort?: 'firstName' | 'lastName';

  /**
   * Sorting order
   */
  order?: 'asc' | 'desc';
}
