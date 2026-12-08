import api from './api';
import { Nomination, Election, ElectionResult, Candidate } from '../types';

// Get elections open for nomination (NOMINATION_ONGOING status)
export const getElectionsForNomination = async (): Promise<Election[]> => {
    try {
        const response = await api.get('/elections/nomination-open');
        return response.data;
    } catch (error) {
        console.error('Error fetching nomination-open elections:', error);
        return [];
    }
};

// Get active elections in voting phase (ELECTION_ONGOING status)
export const getActiveElectionsForCandidate = async (): Promise<Election[]> => {
    try {
        const response = await api.get('/elections/active');
        return response.data;
    } catch (error) {
        console.error('Error fetching active elections:', error);
        return [];
    }
};

// Get completed elections
export const getCompletedElectionsForCandidate = async (): Promise<Election[]> => {
    try {
        const response = await api.get('/elections/completed');
        return response.data;
    } catch (error) {
        console.error('Error fetching completed elections:', error);
        return [];
    }
};

// Get my nominations
export const getMyNominations = async (): Promise<Nomination[]> => {
    try {
        const response = await api.get('/candidate/nominations');
        return response.data;
    } catch (error) {
        console.error('Error fetching my nominations:', error);
        return [];
    }
};

// Submit a new nomination
export const submitNomination = async (
    electionId: number,
    manifestoUrl: string,
    affidavitUrl: string,
    nominationFormUrl: string
): Promise<Nomination> => {
    const response = await api.post('/candidate/nominate', {
        electionId,
        manifestoUrl,
        affidavitUrl,
        nominationFormUrl
    });
    return response.data;
};

// Update an existing nomination
export const updateNomination = async (
    nominationId: number,
    manifestoUrl: string,
    affidavitUrl: string,
    nominationFormUrl: string
): Promise<Nomination> => {
    const response = await api.put(`/candidate/nominations/${nominationId}`, {
        manifestoUrl,
        affidavitUrl,
        nominationFormUrl
    });
    return response.data;
};

// Delete a nomination
export const deleteNomination = async (nominationId: number): Promise<void> => {
    await api.delete(`/candidate/nominations/${nominationId}`);
};

// Get election results for a candidate
export const getCandidateElectionResults = async (electionId: number): Promise<ElectionResult[]> => {
    const response = await api.get(`/candidate/elections/${electionId}/results`);
    return response.data;
};

// Get winner of an election
export const getCandidateWinner = async (electionId: number): Promise<ElectionResult | null> => {
    const response = await api.get(`/candidate/elections/${electionId}/winner`);
    return response.data;
};

// Get candidates by election (for voters to see candidates)
// export const getCandidatesByElection = async (electionId: number): Promise<Candidate[]> => {
//     try {
//         const response = await api.get(`/elections/${electionId}/candidates`);
//         return response.data;
//     } catch (error) {
//         console.error('Error fetching candidates by election:', error);
//         return [];
//     }
// };
export const getCandidatesByElection = async (electionId: number): Promise<Candidate[]> => {
  const response = await api.get(`/candidate/elections/${electionId}/candidates`);
  return Array.isArray(response.data) ? response.data : [];
};
