import type { HofRecord } from '../../domain/hof/schema'

export const syntheticHofFixtures: readonly HofRecord[] = Object.freeze([
  { hof_full_name: 'Synthetic HOF One', family_id: 'HOF_SYNTH_001', ward_or_para: 'SYNTHETIC-PARA-A', primary_phone: 'SYNTHETIC-NOT-CALLABLE-001', family_member_count: 4, contribution_category: 'STANDARD' },
  { hof_full_name: 'Synthetic HOF Two', family_id: 'HOF_SYNTH_002', ward_or_para: 'SYNTHETIC-PARA-B', primary_phone: 'SYNTHETIC-NOT-CALLABLE-002', family_member_count: 3, contribution_category: 'STANDARD' },
  { hof_full_name: 'Synthetic HOF Three', family_id: 'HOF_SYNTH_003', ward_or_para: 'SYNTHETIC-PARA-C', primary_phone: 'SYNTHETIC-NOT-CALLABLE-003', family_member_count: 5, contribution_category: 'STANDARD' },
  { hof_full_name: 'Synthetic HOF Four', family_id: 'HOF_SYNTH_004', ward_or_para: 'SYNTHETIC-PARA-D', primary_phone: 'SYNTHETIC-NOT-CALLABLE-004', family_member_count: 2, contribution_category: 'STANDARD' },
  { hof_full_name: 'Synthetic HOF Five', family_id: 'HOF_SYNTH_005', ward_or_para: 'SYNTHETIC-PARA-E', primary_phone: 'SYNTHETIC-NOT-CALLABLE-005', family_member_count: 6, contribution_category: 'STANDARD' }
])
