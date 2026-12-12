using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CrudOperation.Api.Models;
using CrudOperation.Api.Dtos;

namespace CrudOperation.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PeopleController : ControllerBase
{
    private readonly AppDbContext _context;

    public PeopleController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> CreatePerson(CreatePersonRequest request)
    {
        var person = new Person
        {
            FirstName = request.FirstName,
            LastName = request.LastName
        };

        _context.People.Add(person);
        await _context.SaveChangesAsync();

        return CreatedAtRoute("GetPersonById", new { id = person.Id }, PersonResponse.FromEntity(person));
    }

    [HttpGet]
    public async Task<IActionResult> GetPeople()
    {
        var people = await _context.People
            .Select(p => new PersonResponse(p.Id, p.FirstName, p.LastName))
            .ToListAsync();

        return Ok(people);
    }

    [HttpGet("{id:int}", Name = "GetPersonById")]
    public async Task<IActionResult> GetPersonById(int id)
    {
        var person = await _context.People.FindAsync(id);

        if (person is null)
        {
            return NotFound();
        }

        return Ok(PersonResponse.FromEntity(person));
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdatePerson(int id, UpdatePersonRequest request)
    {
        var person = await _context.People.FindAsync(id);

        if (person is null)
        {
            return NotFound();
        }

        person.FirstName = request.FirstName;
        person.LastName = request.LastName;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeletePerson(int id)
    {
        var person = await _context.People.FindAsync(id);

        if (person is null)
        {
            return NotFound();
        }

        _context.People.Remove(person);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
