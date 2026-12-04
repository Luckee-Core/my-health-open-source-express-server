import type { CanonicalDataClient } from '../canonical-data-client';
import { createDoctor } from '../../data/doctors/create-doctor';
import type { CreateDoctorInput, Doctor } from '../../model/doctor';
import { assertHospitalExists, assertSpecialtyExists } from '../../utils/doctors';

const optionalText = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

/**
 * Creates a doctor after validating input and foreign keys.
 */
export const processCreateDoctor = async (
  client: CanonicalDataClient,
  input: CreateDoctorInput,
): Promise<Doctor> => {
  const name = input.name?.trim() ?? '';
  if (!name) throw new Error('name is required');
  if (!input.hospital_id?.trim()) throw new Error('hospital_id is required');
  if (!input.specialty_id?.trim()) throw new Error('specialty_id is required');

  await assertHospitalExists(client, input.hospital_id);
  await assertSpecialtyExists(client, input.specialty_id);

  return createDoctor(client, {
    name,
    hospital_id: input.hospital_id,
    specialty_id: input.specialty_id,
    notes: optionalText(input.notes),
    npi: optionalText(input.npi),
    phone: optionalText(input.phone),
    fax: optionalText(input.fax),
  });
};
