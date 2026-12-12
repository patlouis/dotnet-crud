using System.ComponentModel.DataAnnotations;
using CrudOperation.Api.Models;

namespace CrudOperation.Api.Dtos;

public record CreatePersonRequest(
    [Required, MaxLength(30)] string FirstName,
    [Required, MaxLength(30)] string LastName);

public record UpdatePersonRequest(
    [Required, MaxLength(30)] string FirstName,
    [Required, MaxLength(30)] string LastName);

public record PersonResponse(int Id, string FirstName, string LastName)
{
    public static PersonResponse FromEntity(Person person) =>
        new(person.Id, person.FirstName, person.LastName);
}
