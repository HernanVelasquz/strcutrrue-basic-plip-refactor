import { Observable } from 'rxjs';

export interface UseCaseInterfaces<TRequest, TResponse> {
  execute(request: TRequest, options?: any): Observable<TResponse>;
}
