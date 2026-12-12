using System.ComponentModel.DataAnnotations;

namespace CrudOperation.Api.Dtos;

public record CreatePersonRequest(
    [Required, MaxLength(30)] string FirstName,
    [Required, MaxLength(30)] string LastName);

public record UpdatePersonRequest(
    [Required, MaxLength(30)] string FirstName,
    [Required, MaxLength(30)] string LastName);
