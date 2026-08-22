import { Injectable } from '@angular/core';

export interface ConsultationRequest {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  /**
   * Submission handler abstraction.
   * Returns a promise simulating a backend endpoint connection.
   */
  async submitConsultationRequest(data: ConsultationRequest): Promise<{ success: boolean; message: string }> {
    // In production, this connects to the backend API endpoint
    console.log('[ContactService] Consultation request payload:', data);
    
    // Simulate network delay for realistic UX testing
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
      success: true,
      message: 'Thank you for your consultation request. Our logistics team will review your requirements and reach out promptly.'
    };
  }
}
